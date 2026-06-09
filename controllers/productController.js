const Product=require('../model/product');
const getProducts=async(req,res)=>{
   
  const category = req.query.category; // "accessories", "food", etc.
  const search = req.query.search || ""; // Search term for product name or description
  let filter = {};

  if (category && category !== "all") {
    filter.category = category;
  }
  if(search){
    filter.name={ $regex: search, $options: 'i' }; // Case-insensitive search in product name
  }

  const products = await Product.find(filter);
  console.log(category);
  res.render("store", {
    search,
    products,
    selectedCategory: category || "all"
  });
}

    
    
module.exports={
    getProducts
}


