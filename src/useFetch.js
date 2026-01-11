import { useEffect, useState } from "react";
import { request } from "./request";

export function useFetch(URL) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [params, setParams] = useState("");
  const [refresh, setRefresh] = useState(false);

  const refetch = (p) => {
    const { params } = p;
    const keys = Object.keys(params);
    let str = "?";
    keys.forEach((key) => {
      str = `${str}` + `${key}` + `=${params[key]}`;
    });
    setParams(str);
    setRefresh(!refresh);
  };

  useEffect(() => {
    request(`${URL}${params}`)
      .catch((err) => setError(`${err.message}`))
      .then((res) => {
        setData(res);
        setIsLoading(false);
      });
  }, [URL, params, refresh]);

  return { data, isLoading, error, refetch };
}
