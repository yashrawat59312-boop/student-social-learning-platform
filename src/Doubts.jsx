import './Doubts.css'
function Doubts() {
    const doubts = [

        {
            name: "Yash",
            title: "React routing problem",
            description: "How does react-router-dom work internally?"
        },

        {
            name: "Rahul",
            title: "DSA confusion",
            description: "Which language is best for DSA preparation?"
        }

    ]
    return (
        <>
            <div className="doubt-container">
                <div className="doubt-box">
                    <h1>Ask Your Doubt</h1>
                    <p> Learn together by asking and solving doubts.</p>
                    <input type="text" placeholder="Enter doubt title" /><br />
                    <textarea placeholder="ask your doubts"></textarea><br />
                    <input type="file" /><br />

                    <button>
                        Post Doubt
                    </button>

                </div>
                <div className='recent-doubts'>
                    <h2>recent doubts</h2>
                    {
                        doubts.map(( item,index) => (
                            <div className='doubt-detail' key={index}>
                                <h3>{item.title}</h3>
                                <p className='username'>Asked by {item.name}</p>
                                <p>{item.description}</p>
                                <div className='doubt-btns'>
                                    <button>reply</button>
                                    <button>View Discussion</button>


                                </div>

                            </div>

                        ))
                    }
                </div>

            </div>
        </>
    )
}
export default Doubts