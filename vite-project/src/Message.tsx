function Message() {
    const name: string = "Diego" //Here I use typing because typescript is cool and unknown types are not.
    return <h1>Hello {name}</h1>;
}

export default Message;