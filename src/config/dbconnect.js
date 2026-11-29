const mongoose = require("mongoose")

const dbConnect = async () => {
    await mongoose.connect("mongodb+srv://rakeshvsharman_db_user:WQMMVW6aJrONzDxy@mongodbrefresher.iu5anqp.mongodb.net/devtinder")
}
module.exports = { dbConnect }
