const app = require("./app");
const { sequelize } = require("./models");

const port = process.env.PORT || 3000;

sequelize
  .authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    console.log("MySQL connected");
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MySQL", error.message);
    process.exit(1);
  });
