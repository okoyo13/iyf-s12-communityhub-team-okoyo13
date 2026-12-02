// ============================================
// LESSON 22 — CLASSWORK EXERCISE
// Plaintext  ->  hash at the call site  ->  put the rule in the MODEL  ->  JWT
// Week 11 · Run with:  node lesson-22-exercise.js
//
// THE QUESTION THIS EXERCISE ANSWERS:
//   "I already hash the password in my register route. Why does it need to be in
//    the schema?"
//
// Because a rule in a route protects that route. A rule in the model protects
// every route that will ever exist — including the ones your teammate writes
// next month without reading your code. Yesterday that idea saved you from a
// typo'd field. Today it's the only thing standing between a leak and a
// plaintext password.
//
// SETUP
//   npm install mongoose bcryptjs jsonwebtoken
//   NO DATABASE NEEDED — everything here runs offline.
//   (Set MONGODB_URI to additionally prove the hook on a real .save().)
//
// STRUCTURE: put each part in its own async function and call them from ONE
//   async function main() { partA(); await partB(); await partC(); await partD(); }
//   main();
// Several separate async IIFEs will interleave their output and you'll see
// Part D print before Part B. Order matters when you're reading a lesson.
//
// Answer key: lesson-22-solution.js  (try first, peek last).
// ============================================
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

// Never hard-code this in a real app — it belongs in .env, loaded with dotenv.
// Anyone holding your JWT secret can mint a token for ANY user.
const JWT_SECRET = process.env.JWT_SECRET || "dev-only-not-a-real-secret";


// ============================================
// PART A — GIVEN. Read it, run it, then find the disaster.
// ============================================

// The same dumb store as Lesson 21. It keeps what you hand it.
const rawUsers = {
  docs: [],
  insertOne(doc) {
    const _id = this.docs.length + 1;
    this.docs.push({ _id, ...doc });
    return { insertedId: _id };
  },
  findOne(query) {
    const keys = Object.keys(query);
    return this.docs.find((d) => keys.every((k) => d[k] === query[k])) || null;
  },
};

// WRITE PATH 1 — the registration route.
function registerNaive({ username, email, password }) {
  const { insertedId } = rawUsers.insertOne({ username, email, password });
  // ...and this object is what the route sends back as JSON:
  return { _id: insertedId, username, email, password };
}

// WRITE PATH 2 — the seed script nobody thinks about at 11pm.
function seedAdminNaive() {
  rawUsers.insertOne({ username: "admin", email: "admin@communityhub.io", password: "admin123" });
}

function loginNaive(email, password) {
  const user = rawUsers.findOne({ email });
  if (!user) return { ok: false, error: "No account with that email" };
  if (user.password !== password) return { ok: false, error: "Wrong password" };
  return { ok: true, user };
}

console.log("\n===== PART A — hand-rolled auth =====");
const apiResponse = registerNaive({ username: "amina", email: "amina@example.com", password: "chelsea2024" });
seedAdminNaive();
console.log("  what the API sent back  ->", JSON.stringify(apiResponse));
console.log("  what is in the database ->", JSON.stringify(rawUsers.docs));
console.log("  login(wrong email)      ->", loginNaive("nobody@example.com", "x").error);
console.log("  login(wrong password)   ->", loginNaive("amina@example.com", "x").error);

// TODO A1 (discuss, answer as comments):
//   Name FOUR things wrong with Part A. Two are about storage, one is about the
//   response, and one is about those two different login error messages.
//     1.Passwords are stored in the database as plaintext instead of hashes.
//     2. The seed script stores the admin password as plaintext too.
//     3. The registration API response exposes the user's password.
//     4. Different login errors reveal whether an email address has an account.
//   (Hint for the fourth: what can an attacker learn by trying 1,000 emails?)

// =// ============================================
// PART B — TODO: hash at the call site.
// ============================================

// Temporary in-memory users for Part B
const users = [];

// TODO B1 — registerHashed({ username, email, password })
//   Hash with bcrypt before storing:  await bcrypt.hash(password, 10)
//   Store the HASH. Return an object WITHOUT the password field.
//   (10 is the cost factor. bcrypt is slow on purpose — that slowness is the
//    feature. The salt is generated for you and lives inside the hash string.)
async function registerHashed({ username, email, password }) {
  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    id: users.length + 1,
    username,
    email,
    password: passwordHash,
  };

  users.push(user);

  // Never return the password or password hash.
  const { password: _, ...safeUser } = user;

  return safeUser;

}

// TODO B2 — loginHashed(email, password)
//   Look the user up, then `await bcrypt.compare(password, user.password)`.
//   Return the SAME generic error for "no such email" and "wrong password":
//     { ok: false, error: "Invalid credentials" }
async function loginHashed(email, password) {
  const user = users.find((item) => item.email === email);

  // Use the same error for an unknown email and a wrong password.
  if (!user) {
    return {
      ok: false,
      error: "Invalid credentials",
    };
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.password,
  );

  if (!passwordMatches) {
    return {
      ok: false,
      error: "Invalid credentials",
    };
  }

  return {
    ok: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  };

}

async function seedAdmin() {
  const passwordHash = await bcrypt.hash("AdminPassword123", 10);

  const admin = {
    id: users.length + 1,
    username: "admin",
    email: "admin@example.com",
    password: passwordHash,
    role: "admin",
  };

  users.push(admin);

  console.log("Admin seeded successfully");
}

//   Copy your hashing line into seedAdmin too. Then answer:
// How many write paths will a real app have?
// Many — registration, seed, admin-create, password-reset,
// import scripts, test fixtures, and more.

// What happens the first time one of them forgets?
// A plaintext password is stored, creating a security vulnerability.

async function runPartB() {
  console.log("\n===== PART B — bcrypt at the call site =====");

  const registeredUser = await registerHashed({
    username: "brian",
    email: "brian@example.com",
    password: "plaintext123",
  });

  console.log("Safe registration response:", registeredUser);

  console.log(
    "Correct login:",
    await loginHashed("brian@example.com", "plaintext123"),
  );

  console.log(
    "Wrong login:",
    await loginHashed("brian@example.com", "wrongpassword"),
  );

  await seedAdmin();

  console.log("Stored users:", JSON.stringify(users, null, 2));
}

await runPartB();

// ============================================
// PART C — TODO: move the rule into the model.
//
// Stop asking every developer to remember. Make forgetting impossible.
// ============================================

if (mongoose) {
 const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: /^\S+@\S+\.\S+$/,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);

  async function hashPassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (error) {
    next(error);
  }
}

userSchema.pre("save", hashPassword);

  userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

const User = mongoose.model("User", userSchema);
 const careless = new User({
  username: "brian",
  email: "b@example.com",
  password: "plaintext123",
});

// Offline stand-in for Mongoose .save()
async function save(doc) {
  await new Promise((resolve, reject) => {
    hashPassword.call(doc, (error) => {
      if (error) reject(error);
      else resolve();
    });
  });

  doc.unmarkModified("password");
  return doc;
}

// First save: password is automatically hashed.
await save(careless);
const firstHash = careless.password;

console.log("\n===== PART C — automatic password hashing =====");
console.log("First save password:", firstHash);
console.log("Password is hashed:", firstHash.startsWith("$2b$"));

// Second save: change username, but do not re-hash password.
careless.username = "brian-updated";
await save(careless);

console.log("Second save password:", careless.password);
console.log("Hash unchanged:", firstHash === careless.password);

// Check password comparison.
console.log(
  "Correct password matches:",
  await careless.comparePassword("plaintext123"),
);

console.log(
  "Wrong password matches:",
  await careless.comparePassword("wrongpassword"),
);

  // C5 — IMPORTANT:
// findByIdAndUpdate() does not trigger the pre("save") hook.
// Therefore, updating a password this way may store plaintext.
// Instead, find the user document, assign the new password,
// and call save() so the password hashing hook runs.
//
// Example:
// const user = await User.findById(id).select("+password");
// user.password = "newpass";
// await user.save();

}


// ============================================
// PART D — TODO: tokens, and the middleware that guards the gate.
// ============================================

// TODO D1 — generateToken(userId)
//   return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: "7d" })
//   Then log the token and paste it into https://jwt.io/.
//   You can read the payload WITHOUT the secret — a JWT is signed, not encrypted.
//   So: never put anything private in it.
function generateToken(userId) {
  return jwt.sign(
    { id: userId },
    JWT_SECRET,
    { expiresIn: "7d" },
  );
}

const realToken = generateToken(users[0].id);

console.log("\n===== PART D — JWT authentication =====");
console.log("Generated JWT:", realToken);
console.log("Decoded payload:", jwt.decode(realToken));

// TODO D2 — FORGE one, the way an attacker would: keep the header and signature,
const [header, payload, signature] = realToken.split(".");

const forgedPayload = {
  ...jwt.decode(realToken),
  id: "someone-elses-id",
};

const forgedToken = [
  header,
  Buffer.from(JSON.stringify(forgedPayload)).toString("base64url"),
  signature,
].join(".");

try {
  jwt.verify(forgedToken, JWT_SECRET);
  console.log("Forged token unexpectedly verified");
} catch (error) {
  console.log("Forged token rejected:", error.name, error.message);
}

// TODO D3 — protect(req, res, next), the middleware (Task 22.3):
//   - no `Authorization` header, or it doesn't start with "Bearer " -> 401
//   - jwt.verify throws (tampered or expired)                       -> 401
//   - otherwise: look the user up, attach it as req.user, call next()
//   Look the user up in the database — don't just trust the payload. The token
//   may belong to an account that was deleted yesterday.
async function protect(req, res, next) {
  const authHeader = req.headers?.authorization;

  // Check whether the Authorization header exists.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Not authorized, token missing",
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    // Verify the token's signature and expiry.
    const decoded = jwt.verify(token, JWT_SECRET);

    // Look up the user instead of trusting the token alone.
    const user = users.find(
      (item) => String(item.id) === String(decoded.id),
    );

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // Attach the authenticated user without exposing the password.
    const { password, ...safeUser } = user;
    req.user = safeUser;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, token invalid",
    });
  }
}

// TODO D4 — test it with a FAKE req/res (no Express, no server needed):
const fakeRes = {
  statusCode: null,
  body: null,
  status(c) {
    this.statusCode = c;
    return this;
  },
  json(b) {
    this.body = b;
    return this;
  },
};

async function testProtect(label, req) {
  const res = { ...fakeRes };
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  console.log(label, {
    statusCode: res.statusCode,
    body: res.body,
    nextCalled,
  });
}

await testProtect("No authorization header", {});

await testProtect("Invalid token", {
  headers: { authorization: "Bearer garbage" },
});

await testProtect("Valid token", {
  headers: { authorization: `Bearer ${realToken}` },
});

// ============================================
// BONUS — authorization (Task 22.4). Authentication is "who are you" (401).
// Authorization is "are you allowed" (403). They are not the same check, and
// `protect` only does the first one.

// function canEdit(post, user) {
//   return (
//     post.author.toString() === user._id.toString() ||
//     user.role === "admin"
//   );
// }

// The route is missing an ownership/authorization check.
// A user must own the post or be an admin before deleting it.
// Return 403 Forbidden when the user is authenticated
// but does not have permission to delete the post.
