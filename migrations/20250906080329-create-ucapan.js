export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Ucapans", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nama: {
        type: Sequelize.STRING,
      },
      pesan: {
        type: Sequelize.TEXT,
      },
      konfirmasi: {
        type: Sequelize.ENUM("hadir", "tidak"),
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable("Ucapans");
  },
};
