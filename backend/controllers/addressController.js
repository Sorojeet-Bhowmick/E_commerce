import Address from "../models/Address.js";

//Save Address
export const saveAddress = async (req,res)=>{
  try{
const address= await Address.create(req.body);
res.json({message:"Address saved successfully",address});
  }catch(error){
    res.status(500).json({message:"error saving address", error});
  }

};

//Get Address by User id
export const getAddresses = async (req,res)=>{
  try{
const addresses= await Address.find({
  userId:req.params.userId
})
res.json(addresses);
  }catch(error){
    res.status(500).json({message:"error fetching addresses", error});
  }
};