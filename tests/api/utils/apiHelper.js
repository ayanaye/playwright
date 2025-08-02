const{test} = require("@playwright/test")

export class apiHelper{

    static async get(endpoint, header = {}){
        const context  =  await request.newContext();
        const response = await request.get(endpoint,options);
        return response
        
    }
}