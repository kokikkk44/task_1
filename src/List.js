import posts from "./data/posts.js";

const bookData = posts;
function List() {
  const PostTitleStyle = {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    marginTop: "5rem",
  };
  const HomeList = {
    display: "flex",
    flexDirection: "column",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };
  const homeLink = {
    color: "#333",
    textDecoration: "none",
  };
  const homePost = {
    border: "1px solid #ccc",
    display: "flex",
    flexDirection: "row",
    marginBottom: "2rem",
    padding: "1rem",
  };
  const homePostInfo = {
    display: "flex",
    justifyContent: "space-between",
  };
  const homePostDate = {
    color: "#888",
    fontSize: ".8rem",
  };
  const homePostCategories = {
    display: "flex",
    flexWrap: "wrap",
  };
  const homePostCategory = {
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
  const homeContainer = {
    margin: "40px auto",
    maxWidth: "800px",
    padding: "0 1rem",
  };

  return (
    <div style={homeContainer}>
      <ul>
        {bookData.map((data, index) => {
          const date = data.createdAt.slice(0, 10).replace(/-/g, "");
          return (
            <li style={HomeList}>
              <a style={homeLink} href="/lists/1">
                <div style={homePost}>
                  <div>
                    <div style={homePostInfo}>
                      <div style={homePostDate} key={index}>
                        {date}
                      </div>
                      <div style={homePostCategories}>
                        {data.categories.map((category) => {
                          return (
                            <div style={homePostCategory} key={index}>
                              {category}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <p style={PostTitleStyle}>{data.title}</p>

                    <div
                      style={HomePostBodyAnny}
                      dangerouslySetInnerHTML={{ __html: data.content }}
                    />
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
