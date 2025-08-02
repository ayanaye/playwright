const {test, expect} = require("@playwright/test");
const{testData} = require("./test-data/testData")
const {apiHelper} = require("./utils/apiHelper")

test.describe('GRUD API',() =>{


test('POST API Call', async({request, baseURL}) =>{
    // const postResponse = await request.post(`${baseURL}/myaccount/products`,{
    //     headers:{
    //         'Authorization': testData.cashWiseAPIToken
    //     },
    //     data:testData.postProductPayload
    //     })
        const response = await apiHelper.get(`${baseURL}/myaccount/products`,{
            header:{
            'Authorization': testData.cashWiseAPIToken
        },
        data:testData.postProductPayload
        })

        await expect(postResponse.status()).toBe(201);
        const postResponseBody = await postResponse.json();
        await expect(postResponseBody.product_title).toBe('Product Backend');
        console.log(await postResponse.text())
        const productId = postResponseBody.product_id;
 
    const getResponse = await request.get(`${baseURL}/myaccount/products/${productId}`, {
        headers:{
            'Authorization': testData.cashWiseAPIToken
        }
    });
    console.log(`${baseURL}/myaccount/products/${productId}`);
    

    await expect(getResponse.status()).toBe(200);
    console.log( await getResponse.text());
    const getResponseBody = await getResponse.json();
    await expect(getResponseBody.product_title).toBe('Product Backend');
    await expect(getResponseBody.product_price).toBe(500)

    const putResponse = await request.put(`${baseURL}/myaccount/products/${productId}`,{
        headers:{
            'Authorization': testData.cashWiseAPIToken
        },
        data:testData.updatePorductPayload
        })
        await expect(putResponse.status()).toBe(200);
        const putResponseBody = await putResponse.json();
        await expect(putResponseBody.product_price).toBe(1000)

    const deleteResponse = await request.delete(`${baseURL}/myaccount/products/${productId}`,{
        headers:{
            'Authorization': testData.cashWiseAPIToken
        }})

        await expect(deleteResponse.status()).toBe(200)
})
})