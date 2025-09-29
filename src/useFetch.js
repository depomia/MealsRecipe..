import { useEffect, useState } from "react";

const useFetch = (url) => {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        setData(null)
        setError(null)
        fetch(url).then((res) => {
            if (!res.ok) {
                throw new Error('Failed to fetch data')
            }
            return res.json()
        }).then(result => {
            setData(result)
        }).catch(err => {
            setError(err.message)
        })
    }, [url])
    return { data, error }
}
export default useFetch
