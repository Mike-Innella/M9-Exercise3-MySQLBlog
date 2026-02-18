## Exercise 3: Blog Backend (MySQL)

[](https://github.com/Mike-Innella/M9-API-Development-Labs#exercise-3-blog-backend-mysql)

**Goal:** Recreate the Blog using MySQL. This requires defined relationships (Associations).

### 1. The Models (`models/`)

[](https://github.com/Mike-Innella/M9-API-Development-Labs#1-the-models-models-1)

In SQL, we can't embed arrays easily. We need separate tables for `Users`, `Posts`, `Likes`, and `Comments`.

**`models/index.js` (Setup & Associations)**

```js
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize("blog_db", "root", "password", {
  host: "localhost",
  dialect: "mysql",
});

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

const Like = sequelize.define("Like", {}); // Join table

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
```
