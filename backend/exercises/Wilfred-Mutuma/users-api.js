// Week 10 - Users API Exercise
// Wilfred Mutuma

const users = [
  {
    id: 1,
    name: "Rodricks Okoyo",
    email: "okoyorodricks@gmail.com",
  },
  {
    id: 2,
    name: "Wilfred Mutuma",
    email: "wilfredmtm@gmail.com",
  },
  {
    id: 3,
    name: "Taura James",
    email: "taurajames4@gmail.com",
  },
  {
    id: 4,
    name: "James Mwangi",
    email: "jamesmwangi96ismyhandle@gmail.com",
  },
];

// Get all users
function getAllUsers() {
  return users;
}

// Get a user by ID
function getUserById(id) {
  return users.find((user) => user.id === id);
}

// Validate user data
function validateUser(user) {
  if (!user.name || user.name.trim() === "") {
    return {
      valid: false,
      message: "Name is required.",
    };
  }

  if (!user.email || user.email.trim() === "") {
    return {
      valid: false,
      message: "Email is required.",
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(user.email)) {
    return {
      valid: false,
      message: "Invalid email address.",
    };
  }

  return {
    valid: true,
    message: "User data is valid.",
  };
}

// Display all users
console.log("=== COMMUNITYHUB USERS API ===");

console.log("\nAll Team Members:");

getAllUsers().forEach((user) => {
  console.log(`${user.id}. ${user.name} - ${user.email}`);
});

// Find user by ID
console.log("\nFinding User with ID 4:");
console.log(getUserById(4));

// Test valid user
console.log("\nValidating a Valid User:");
console.log(
  validateUser({
    name: "John Doe",
    email: "john@gmail.com",
  }),
);

// Test invalid user
console.log("\nValidating an Invalid User:");
console.log(
  validateUser({
    name: "John Doe",
    email: "invalid-email",
  }),
);