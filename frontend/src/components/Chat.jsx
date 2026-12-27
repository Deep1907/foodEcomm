import React from 'react'

const Chat = () => {
  return (

        <div className='chat'>
            <form>
                <h3>Any Query ? Message Here</h3>
                <hr />
                <div>
                    <div></div>
                    <div className='chat_inp_box'>
                        <input type="text" placeholder="Send Message" />
                        <button className='chat_btn'>Send Message</button>
                    </div>
                </div>
            </form>    
        </div>

  )
}

export default Chat
