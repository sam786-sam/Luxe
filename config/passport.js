const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const db = require('./database'); // This correctly points to your database wrapper

// This function saves the user ID into the session
passport.serializeUser((user, done) => {
  // `user` comes from the GoogleStrategy's `done(null, user)` call
  done(null, user.id);
});

// This function retrieves the user data from the session
passport.deserializeUser(async (id, done) => {
  try {
    const [user] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    done(null, user[0]);
  } catch (err) {
    done(err, null);
  }
});

// This is the core Google authentication logic
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL, // Ensure this is in your .env file
    proxy: true // Important if you deploy behind a proxy like Heroku or Nginx
  },
  async (accessToken, refreshToken, profile, done) => {
    console.log('Google profile received:', profile.displayName);
    try {
      const email = profile.emails && profile.emails.length > 0 ? profile.emails[0].value : null;
      if (!email) {
        return done(new Error("No email found in Google profile"), null);
      }
      
      const googleId = profile.id;
      const name = profile.displayName;

      // 1. Check if the user already exists in our database
      const [existingUser] = await db.query('SELECT * FROM users WHERE google_id = ?', [googleId]);

      if (existingUser && existingUser.length > 0) {
        // If user exists, return that user
        console.log('Existing user found:', existingUser[0].name);
        return done(null, existingUser[0]);
      }

      // 2. If user does not exist, create a new user
      console.log('Creating a new user:', name);
      const [result] = await db.query(
        'INSERT INTO users (google_id, name, email) VALUES (?, ?, ?)',
        [googleId, name, email]
      );

      // 3. Fetch the newly created user and return it
      const [newUser] = await db.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
      console.log('New user created:', newUser[0].name);
      done(null, newUser[0]);

    } catch (error) {
      console.error('Error during Google OAuth strategy:', error);
      done(error, null);
    }
  }
));