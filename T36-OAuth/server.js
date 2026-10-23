require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const express = require("express");
const passport = require("passport");
const session = require("express-session");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

const app = express();

// Session setup
app.use(session({ secret: "mySecret", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

// Serialize user
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user
passport.deserializeUser((user, done) => {
  done(null, user);
});

// Google OAuth Strategy (credentials come from .env, see .env.example)
passport.use(new GoogleStrategy({
    clientID: process.env.OAUTH_CLIENTID,
    clientSecret: process.env.OAUTH_CLIENTSECRET,
    callbackURL: process.env.OAUTH_CALLBACKURL || "http://localhost:5000/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    // Here you’d normally check if user exists in DB, if not, save them
    return done(null, profile);
  }
));

// Routes
app.get("/", (req, res) => {
  res.send('<a href="/auth/google">Login with Google</a>');
});

// Start Google login
app.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback after Google auth
app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.send(`Hello ${req.user.displayName}, you are logged in!`);
  }
);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
