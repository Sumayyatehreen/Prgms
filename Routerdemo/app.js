var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();
app.use(logger('dev'));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// Parent API router & middleware
var apiRouter = express.Router();
apiRouter.use(function(req, res, next) {
  console.log('Parent API Middleware');
  next();
});

// Child users router & middleware
var apiUsersRouter = express.Router();
apiUsersRouter.use(function(req, res, next) {
  console.log('Child Users Middleware');
  next();
});

// GET all users
apiUsersRouter.get('/', function(req, res) {
  res.send('List of all users');
});

// GET user by ID
apiUsersRouter.get('/:id', function(req, res) {
  res.send('User ID: ' + req.params.id);
});

// Mount child router onto parent API router, then onto /api
apiRouter.use('/users', apiUsersRouter);
app.use('/api', apiRouter);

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

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

module.exports = app;
