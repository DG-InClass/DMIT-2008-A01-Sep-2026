// components/Byline.js

export default function Byline({author, githubUserName}) {
    const href = `https://github.com/${githubUserName}`;
    return <>
        <span>by {author}</span>
        {
            githubUserName &&
            <a href={href} target="_blank">GitHub Profile</a>
        }
    </>
}