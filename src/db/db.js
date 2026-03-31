import pg from "pg";
import Sequelize from "sequelize";
import config from "../../config.json" with {type: "json"};

export const sequelize = new Sequelize.Sequelize({
	dialect: "postgres",
	dialectModule: pg,
	host: config.postgresHost || "localhost",
	port: config.postgresPort || 5432,
	database: config.postgresDatabase,
	username: config.postgresUsername,
	password: config.postgresPassword
});

export const Authors = sequelize.define("authors", {
	authorId: {
		type: Sequelize.INTEGER,
		primaryKey: true,
		autoIncrement: true,
		field: "author_id"
	},
	name: {
		type: Sequelize.STRING,
		allowNull: false,
		defaultValue: "(Unknown name)"
	},
	comments: {
		type: Sequelize.STRING
	}
});

export const Items = sequelize.define("items", {
	itemId: {
		type: Sequelize.INTEGER,
		primaryKey: true,
		autoIncrement: true,
		field: "item_id"
	},
	name: {
		type: Sequelize.STRING,
		allowNull: false,
		defaultValue: "(Unknown name)"
	},
	authorId: {
		type: Sequelize.INTEGER,
		field: "author_id"
	},
	comments: {
		type: Sequelize.STRING
	}
});

export const Concepts = sequelize.define("concepts", {
	conceptId: {
		type: Sequelize.INTEGER,
		primaryKey: true,
		autoIncrement: true,
		field: "concept_id"
	},
	name: {
		type: Sequelize.STRING,
		allowNull: false,
		defaultValue: "(Unknown name)"
	},
	category: {
		type: Sequelize.STRING
	},
	subcategory: {
		type: Sequelize.STRING
	},
	comments: {
		type: Sequelize.STRING
	}
});

Authors.hasMany(Items, {foreignKey: "authorId", onDelete: "SET NULL"});
Items.belongsTo(Authors, {foreignKey: "authorId", onDelete: "SET NULL"});

await sequelize.sync();
