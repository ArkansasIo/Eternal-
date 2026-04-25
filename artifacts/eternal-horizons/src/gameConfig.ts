export const GameDatabaseConfig = {
  version: "1.0.4",
  server: {
    maxPlayers: 2000,
    tickRate: 30,
    saveIntervalMs: 60000,
    region: "us-west",
  },
  tables: {
    users: {
      columns: [
        { name: "id", type: "uuid", primary: true },
        { name: "username", type: "varchar(255)" },
        { name: "password_hash", type: "varchar(255)" },
        { name: "created_at", type: "timestamp" }
      ]
    },
    characters: {
      columns: [
        { name: "id", type: "uuid", primary: true },
        { name: "user_id", type: "uuid", foreignKey: "users.id" },
        { name: "name", type: "varchar(255)" },
        { name: "level", type: "int" },
        { name: "class", type: "varchar(50)" },
        { name: "subclass", type: "varchar(50)" },
        { name: "map_location_id", type: "varchar(50)" },
        { name: "x_pos", type: "float" },
        { name: "y_pos", type: "float" },
        { name: "z_pos", type: "float" },
        { name: "hp", type: "int" },
        { name: "mp", type: "int" },
        { name: "stamina", type: "int" }
      ]
    },
    inventory: {
      columns: [
        { name: "id", type: "uuid", primary: true },
        { name: "character_id", type: "uuid", foreignKey: "characters.id" },
        { name: "item_id", type: "varchar(255)" },
        { name: "quantity", type: "int" },
        { name: "slot_index", type: "int" }
      ]
    },
    quests: {
       columns: [
        { name: "id", type: "uuid", primary: true },
        { name: "character_id", type: "uuid", foreignKey: "characters.id" },
        { name: "quest_id", type: "varchar(255)" },
        { name: "status", type: "enum(active, completed, failed)" },
        { name: "progress", type: "int" }
       ]
    }
  },
  worldSettings: {
     pvpEnabled: true,
     deathPenalty: "Runes dropped on death",
     maxPartySize: 4,
     globalIllumination: true
  }
};
