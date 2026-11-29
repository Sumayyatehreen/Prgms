var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
var crypto = require('crypto');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect("mongodb://127.0.0.1:27017/authDB")
  .then(() => console.log("Connected to MongoDB"))
  .catch(console.error);

const User = mongoose.model("user", new mongoose.Schema({
  username: String,
  password: String,
}));

const hashPwd = (pwd) => crypto.createHash("sha256").update(pwd).digest("hex");
app.post("/register", async (req, res) => {
  try {
    const username = req.body.username || req.body.name;
    const { password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: "Username and password required" });
    if (await User.findOne({ username })) return res.status(409).json({ success: false, message: "Username already exists" });

    await User.create({ username, password: hashPwd(password) });
    res.status(201).json({ success: true, message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const username = req.body.username || req.body.name;
    const { password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: "Username and password required" });

    const user = await User.findOne({ username });
    if (!user || hashPwd(password) !== user.password) {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }

    res.status(200).json({ success: true, message: "Login successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

module.exports = app;
