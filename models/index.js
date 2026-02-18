const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(
  process.env.MYSQL_DB || "blog_db",
  process.env.MYSQL_USER || "root",
  process.env.MYSQL_PASSWORD || "password",
  {
    host: process.env.MYSQL_HOST || "localhost",
    port: Number(process.env.MYSQL_PORT) || 3306,
    dialect: "mysql",
  },
);

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
});

const Post = sequelize.define("Post", {
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  image: DataTypes.STRING,
});

const Comment = sequelize.define("Comment", {
  text: DataTypes.STRING,
});

const Like = sequelize.define("Like", {});

// Relationships
User.hasMany(Post);
Post.belongsTo(User);

User.hasMany(Comment);
Comment.belongsTo(User);

Post.hasMany(Comment);
Comment.belongsTo(Post);

// Many-to-Many for Likes
User.belongsToMany(Post, { through: Like });
Post.belongsToMany(User, { through: Like });

module.exports = { sequelize, User, Post, Comment, Like };
