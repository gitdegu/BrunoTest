const checkResponseNotEmpty = function(actualJson){
  if(actualJson.length!=0) return true;
  return false;
}

module.exports={
  checkResponseNotEmpty
}