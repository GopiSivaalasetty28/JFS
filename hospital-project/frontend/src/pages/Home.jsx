import { useEffect } from "react";

import API from "../services/api";

import Hero from "../components/Hero";

function Home() {

  useEffect(() => {

    API.get("/")
      .then((res) => {
        console.log(res.data);
      });

  }, []);

  return (
    <div>
      <Hero />
    </div>
  );
}

export default Home;