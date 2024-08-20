"use client";
import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState("science");
  const [img, setImg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 检查文件是否存在
    if (!file) {
      alert("Please select a file.");
      return;
    }

    // 检查文件类型是否为 PDF
    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      return;
    }

    if (
      !img ||
      (img.type !== "image/jpeg" &&
        img.type !== "image/png" &&
        img.type !== "image/jpg" &&
        img.type !== "image/webp")
    ) {
      alert("Please upload a JPEG image.");
      return;
    }

    // 检查其他表单字段是否已填写
    if (!title || !subTitle || !summary || !category) {
      alert("Please fill in all the fields.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("img", img);
    formData.append("title", title);
    formData.append("subTitle", subTitle);
    formData.append("summary", summary);
    formData.append("category", category);

    try {
      const response = await axios.post("/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 201) {
        alert("Article uploaded");
        setFile(null);
        setTitle("");
        setSubTitle("");
        setSummary("");
        setCategory("");
        setImg("");
      } else {
        alert("Failed to upload article");
      }
    } catch (error) {
      alert("An error occurred while uploading the article.");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label for="pdf">Pdf:</label>
        <input
          type="file"
          name="pdf"
          onChange={(e) => {
            setFile(e.target.files[0]);
          }}
        />
        <input
          type="text"
          placeholder="Title"
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Sub Title"
          onChange={(e) => {
            setSubTitle(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Summary"
          onChange={(e) => {
            setSummary(e.target.value);
          }}
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
          }}
        >
          <option value="science">Science</option>
          <option value="socialScience">Social Science</option>
          <option value="humanities">Humanities</option>
        </select>
        <label for="img">Image:</label>
        <input
          type="file"
          name="img"
          onChange={(e) => {
            setImg(e.target.files[0]);
          }}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Upload;
