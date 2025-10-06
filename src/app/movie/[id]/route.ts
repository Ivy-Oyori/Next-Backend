import { movies } from "@/app/movies/db";

export async function GET(_req:Request, {params}: {params:{id:string}}){
     
    const{id}= await params; 
    const movie = movies.find(m=> m.id === +id) //+id converts the id to a number or youcan use Number (ID)

    return movie ? new Response(JSON.stringify(movie)): new Response("Movie Not found", {status : 404});
}

//for PATCH
 export async function PATCH(req:Request{params}:{params:{id:string}}){
    const{id} = params;
    const movieId = +id

    //check if movie exists
    const movie = movies.find((m)=> m.id ===movieId);

    if (!movie) {
        return new Response(JSON.stringify({error: "movie Not found : ("}),{status:404})
    }
     

//provide detaisl for the movie by try and catch blocks
    try{
       const updatedMovie = await req.json()

       //find index of the movie
       const index = movies.findIndex(m =>m.id === movieId)
    
       if(!movie) {
           return new Response(JSON.stringify({error: "Movie Not Found"}), {status: 404,})
    
       }
         //update the movie by updating the movie and the index
         
         movies [index] = {...movie, ...updatedMovie}

         return new Response (JSON.stringify(movies[index]), {status: 200})

    } catch (error){
        return new Response(JSON.stringify({error: "Failed to parse JSON"}), {status: 400,})
    }
    
 }


  export async function DELETE (req: Request, {params} : {params: {id:string}}){

     const {id} = params;
     const movieId = +id;

     // find the movie index
      const index = movies.findIndex(m=>m.id === movieId)

      if(index === -1){
         return new Response(JSON.stringify({error: "Movie not found"}), {status: 404,})
      }
       
      movies.splice(index, 1)

      return new Response (JSON.stringify({message: "Movie deleted successfully"}),{status: 200})

      //now go thunder client type Id and select delete
    }, 