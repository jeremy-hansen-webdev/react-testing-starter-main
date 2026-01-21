import SearchBox from "../components/SearchBox";

const PlaygroundPage = () => {
  return (
    <div>
      <SearchBox onChange={(text) => console.log(text)} />
    </div>
  );
};

export default PlaygroundPage;
