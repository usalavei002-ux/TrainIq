import useClientSearch from "./useClientSearch"

export default function useInfinityScroll() {
    const searchHandler = async (value: string) => {

    }
    const {search, handleSearch} = useClientSearch({onSearch: searchHandler}) 

    return {
        search,
        handleSearch,
    }
}