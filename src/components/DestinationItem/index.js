import './index.css'

const DestinationItem = props => {
  const {destinationDetails} = props
  const {imgUrl, name} = destinationDetails
  return (
    <li className="userCardContainer">
      <img src={imgUrl} className="images" alt={name} />
      <p className="destinationName">{name}</p>
    </li>
  )
}

export default DestinationItem
