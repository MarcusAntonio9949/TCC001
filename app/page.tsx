"use client"
import  Image from "next/image"
import IFLogo from "./assets/iFLogo.png"
import { useChat } from "ai/react"
import { Message } from "ai"

const Home = () => {
    const { append, isLoading, messages, input, handleInputChange, handleSubmit } = useChat()
    const noMessages = false

    return (
        <main>
            <Image src={IFLogo} width="250" height="250" alt="logo" />
            <section className={noMessages ? "" : "populated"}>
                {noMessages ? (
                    <>
                        <p className="starter-text">

                        </p>
                        <br/>
                        {/*<PromptSuggestionRow>*/}
                    </>
                ) : (
                        <>
                            {/*<LoadingBubble>*/}
                        </>
                )}
                <form onSubmit= {handleSubmit}>
                    <input className="question-box" onChange={handleInputChange} value={input} placeholder="Take our artificial intelligence for a test drive" />
                    <input type="submit" />
                </form>
            </section>
        </main>
    )
}

export default Home