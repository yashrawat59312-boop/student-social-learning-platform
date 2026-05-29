import "./Feed.css"

function Feed() {

  const posts = [

    {
      name: "Yash",
      update: "Started learning React today 🚀"
    },

    {
      name: "Rahul",
      update: "Completed HTML and CSS roadmap ✅"
    },

    {
      name: "Ankit",
      update: "Shared best DSA resources with community 📚"
    },

    {
      name: "Priya",
      update: "Maintained 15 day study streak 🔥"
    }

  ]

  return (

    <div className="feed-container">

      <div className="feed-header">

        <h1>Community Feed</h1>

        <p>
          Explore student learning activities and community updates.
        </p>

      </div>



      <div className="posts-container">

        {
          posts.map((post, index) => (

            <div className="post-card" key={index}>

              <div className="user-info">

                <div className="profile-circle">
                  {post.name[0]}
                </div>

                <div>

                  <h3>{post.name}</h3>

                  <span className="time">
                    2 hours ago
                  </span>

                </div>

              </div>



              <p className="post-text">
                {post.update}
              </p>



              <div className="post-buttons">

                <button>Like</button>

                <button>Comment</button>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default Feed