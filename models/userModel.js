const db = require('../db');
const UserModel = {
    create: (user, callback) => {
        const { user_id, full_name, mob_num, pan_num, manager_id, created_at, updated_at, is_active } = user;
        db.run(`INSERT INTO users (user_id, full_name, mob_num, pan_num, manager_id, created_at, updated_at, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [user_id, full_name, mob_num, pan_num, manager_id, created_at, updated_at, is_active], callback);
    },
    get: (filters,callback)=>{
        let query="SELECT * FROM users WHERE 1=1";
        const params=[];
        if(filters.user_id){
            query+=" AND user_id = ?";
            params.push(filters.user_id);
        }

        if(filters.mob_num){
            query+=" AND mob_num = ?";
            params.push(filters.mob_num);
        }
        if(filters.manager_id){
            query+=" AND manager_id = ?";
            params.push(filters.manager_id);
        }
        db.all(query, params, callback);
    },
    update:(user_id,updates,callback)=>{
        const fields=[];
        const params=[];

        for (const key in updates) {
            fields.push(`${key} = ?`);
            params.push(updates[key]);
        }

        fields.push("updated_at = ?");
        params.push(new Date().toISOString());
        
        params.push(user_id);
        const query = `UPDATE users SET ${fields.join(", ")} WHERE user_id = ?`;
        
        db.run(query, params, callback);
    },
    delete:(filters,callback)=>{
        let query="DELETE FROM users WHERE 1=1";
        const params=[];
        if(filters.user_id){
            query+=" AND user_id = ?";
            params.push(filters.user_id);
        }
        if(filters.mob_num){
            query+=" AND mob_num = ?";
            params.push(filters.mob_num);
        }
        db.run(query, params, callback);
    }
}
module.exports = UserModel;
