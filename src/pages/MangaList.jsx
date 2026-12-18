
import React, { useEffect, useState } from "react";
import api from "../api/api";
import Card from "./Card";
import "./MangaList.css";

const MangaList = () => {
  const [manga, setManga] = useState([]);
  const [manhwa, setManhwa] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mangaRes, manhwaRes] = await Promise.all([
          api.get("/content/manga"),
          api.get("/content/manhwa"),
        ]);

        setManga(mangaRes.data);
        setManhwa(manhwaRes.data);
      } catch (error) {
        console.error(
          "Error fetching manga:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading manga...</p>;

  return (
    <div>
      <section>
        <h1>Manga</h1>

        <div className="grid-list">
          {manga.map((item) => (
            <Card key={item._id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <h1>Manhwa</h1>

        <div className="manhwa-list">
          {manhwa.map((item) => (
            <Card key={item._id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default MangaList;
