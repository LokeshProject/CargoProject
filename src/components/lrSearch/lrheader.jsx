import { useNavigate } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
export const LrHeader = (props) => {
  const { backAction, headerLabel } = props
  const navigate = useNavigate()
  const goBack = () => {
    navigate(-1);
  };
  return (
    <div className="header-mobile">
      <div className="header-back" onClick={backAction ? (e) => backAction(e) : goBack}>
        <ArrowBackIcon />
      </div>
      <div className="header-Label">{headerLabel ? headerLabel : 'LR Search'}</div>
    </div>
  )
}
