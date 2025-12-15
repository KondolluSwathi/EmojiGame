import './index.css'

const EmojiCard = props => {
  const {emojiCardDetails, clickEmoji} = props
  const {emojiName, emojiUrl, id} = emojiCardDetails
  const onClickEmojiCard = () => {
    clickEmoji(id)
  }

  return (
    <li className="emoji-item">
      <button type="button" onClick={onClickEmojiCard} className="emoji-btn">
        <img className="emoji-icon" src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard
