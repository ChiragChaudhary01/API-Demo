import { useEffect, useState } from "react"
import axios from 'axios';

function App() {
  const [movieName, setMovieName] = useState('shiddat');
  const [movieData, setMovieData] = useState(null);

  useEffect(() => {
    handleSearch();
  }, []);

  const handleSearch = async () => {
    try {
      const responce = await axios.get(`http://www.omdbapi.com/?t=${movieName}&apikey=6382131a`);
      setMovieData(responce.data);
      console.log(responce);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-gray-200 flex justify-between p-2">
        <div>
          <h6 className="font-bold pt-1 text-yellow-500 pl-2">Search Movies</h6>
        </div>
        <div className="relative bg-gray-300 rounded-[6px]">
          <input type="text" onChange={(e) => setMovieName(e.target.value)} value={movieName} className="ml-1 mr-8 my-1 bg-white rounded-[3px] px-2 py-1" />
          <img src="search-svgrepo-com (1).svg" alt="Search" className="w-4 absolute right-2 top-3 hover:cursor-pointer hover:scale-110 duration-200" onClick={handleSearch} />
        </div>
        <div>                 </div>
      </div>
      <div className="flex justify-center w-full">
        {movieData && movieData.Response !== "False" ?
          <div className="bg-gray-200 flex flex-col gap-2 p-5 rounded-xl">
            <img src={movieData.Poster} alt="Poster" className="rounded-xl" />
            <h2 className="font-medium"><span className="font-bold pl-2">Title:</span> {movieData.Title}</h2>
            <h2 className="font-medium"><span className="font-bold pl-2">IMDB Rating:</span> {movieData.imdbRating}</h2>
            <h2 className="font-medium"><span className="font-bold pl-2">Released On:</span> {movieData.Released}</h2>
            <h2 className="font-medium"><span className="font-bold pl-2">Language:</span> {movieData.Language}</h2>
            <h2 className="font-medium"><span className="font-bold pl-2">Actors:</span> {movieData.Actors}</h2>
          </div>
          :
          <div>Movie Not found.</div>
        }
      </div>
    </div>
  )
}

export default App
