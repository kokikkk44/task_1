import posts from "./data/posts.js";

const bookData = posts;
function List() {
  const PostTitleStyle = {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    marginTop: "5rem",
  };
  const HomeListPw2UM = {
    display: "flex",
    flexDirection: "column",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };
  const homeLinkDG8iO = {
    color: "#333",
    textDecoration: "none",
  };
  const homePost5tdqA = {
    border: "1px solid #ccc",
    display: "flex",
    flexDirection: "row",
    marginBottom: "2rem",
    padding: "1rem",
  };
  const homePostInfoGRmq = {
    display: "flex",
    justifyContent: "space-between",
  };
  const homePostDateTvudI = {
    color: "#888",
    fontSize: ".8rem",
  };
  const homePostCategoriesJjpkh = {
    display: "flex",
    flexWrap: "wrap",
  };
  const homePostCategoryMwsK3 = {
    border: "1px solid #06c",
    borderRadius: ".2rem",
    color: "#06c",
    fontSize: ".8rem",
    marginRight: ".5rem",
    padding: ".2rem .4rem",
  };
  const HomePostBodyAnny = {
    fontSize: "1rem",
    lineHeight: 1.5,
  };
  const homeContainercFWd = {
    margin: "40px auto",
    maxWidth: "800px",
    padding: "0 1rem",
  };

  return (
    <div>
      <ul>
        {bookData.map((data, index) => {
          const date = data.createdAt.slice(0, 10).replace(/-/g, "");
          return (
            <li style={HomeListPw2UM}>
              <a style={homeLinkDG8iO} href="/lists/1">
                <div style={homePost5tdqA}>
                  <div>
                    <div style={homePostInfoGRmq}>
                      <div style={homePostDateTvudI} key={index}>
                        {date}
                      </div>
                      <div style={homePostCategoriesJjpkh}>
                        {data.categories.map((category) => {
                          return (
                            <div style={homePostCategoryMwsK3} key={index}>
                              {category}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <p style={PostTitleStyle}>{data.title}</p>
                    <div style={HomePostBodyAnny}>
                      {data.content.replace(/<br\s*\/?>/g, "")}
                    </div>
                  </div>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default List;
