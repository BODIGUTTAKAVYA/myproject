const myReducer = (currentdata = { inputValue: "----------------------", cart: [], productdetails: {} }, action) => {

    if (action.type === "input") {
        currentdata = {
            ...currentdata,
            inputValue: action.payload.inputValue
        }
    }
    else if (action.type === "product-details") {
        currentdata = {
            ...currentdata,
            productdetails: action.payload
        }
    }

    return currentdata
}
export default myReducer