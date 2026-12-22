var username = "  Rizwan      Bhatti  ";

// Remove Extra Spaces
var cleanUsername = username.trim().replace(/\s+/g, ' ');

// Convert to Lowercase
var finalUsername = cleanUsername.toLowerCase();

// Display Final Username
console.log("Final Username:", finalUsername);