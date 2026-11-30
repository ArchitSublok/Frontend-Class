// implementing infinite scrolling from scratch

/*
involves handling the scroll event, loading more data, and updating the state
*/

import { useState, useEffect } from "react";

export default function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products?limit=10&skip=${page * 10}`)
      .then((res) => res.json())
      .then((data) => {
        setItems((prev) => [...prev, ...data.products]);
        if (page * 10 + data.products.length >= data.total) {
          setHasMore(false);
        }
        setLoading(false);
      });
  }, [page]);

  useEffect(() => {
    function handleScroll() {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;

      if (nearBottom && !loading && hasMore) {
        setPage((prev) => prev + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.title} - ${item.price}
          </li>
        ))}
      </ul>
      {loading && <p>Loading...</p>}
      {!hasMore && <p>No more items</p>}
    </div>
  );
}


export default function a(){
  return(
    <>
    
    </>
  );
}