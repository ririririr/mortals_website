"use client";
import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";

const Page = ({ params: { id } }) => {
  const [state, setState] = useState(false); //false = loading, true = loaded

  useEffect(() => {
    const fetchArticle = async () => {
      const response = await axios.get(`/api/fetchArticle?id=${id}`);
      const data = response.data;
      console.log(data);
      setState(true);
    };
    fetchArticle();
  }, [id]);

  return state ? <div>success</div> : <div>Loading...</div>;
};

export default Page;
