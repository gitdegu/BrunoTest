var isTargetCountryPresent=false;

const common={
  checkResponseNotEmpty (actualJson){
    if(actualJson.length!=0) return true;
    return false;
  },
  checkResponseHasTargetCountry (actualJson, targetcountry){
    isTargetCountryPresent=false;
    actualJson.forEach((eachOfr)=>{
      //console.log(eachOfr.country);
    if(eachOfr.country==targetcountry) isTargetCountryPresent=true;
                  });
    return isTargetCountryPresent;
  }
                     
                      
};

// if(eachOfr.country == targetcountry)   return true;          
module.exports={
  common
}
