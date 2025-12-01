
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const saveLocalData=(keyParam: string,valueParam:any)=>{
 try{
  console.log(`Saving local storage data for key: ${keyParam}`);
  localStorage.setItem(keyParam,JSON.stringify(valueParam));
  console.log(`Successfully!!! Saved local storage data for key: ${keyParam}`);
 }
 catch(err){
  console.error(`Error while saving data in local storage for: ${keyParam}`, err);
}
}

export const getLocalData=(keyParam:string)=>{
  try{
    console.log(`Fetching data from local storage for : ${keyParam}`);
    const response = localStorage.getItem(keyParam);
    console.log(`Successfully fetched data from local storage for: ${keyParam}`);
    return JSON.parse(response as string);
  }
  catch(err){

    console.error(`Error while fetching data from local storage for: ${keyParam}`, err);
  }
}