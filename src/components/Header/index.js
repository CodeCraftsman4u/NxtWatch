import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'

import {BsMoon, BsBrightnessHigh} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'

import ThemesAndVideoContext from '../../context/ThemesAndVideoContext'

import {
  NavbarContainer,
  HeaderLogo,
  ActionsControlContainer,
  ThemButton,
  ProfileImage,
  LogoutButton,
  LogoutPopupContainer,
  LogoutIconButton,
  ConfirmationTest,
  ButtonsContainer,
  ConfirmButton,
  CloseButton,
} from './styledComponents'

const Header = props => (
  <ThemesAndVideoContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value
      const color = isDarkTheme ? '#ffffff' : '#00306e'
      const bgColor = isDarkTheme ? '#231f20' : '#f1f5f9'

      const onChangeTheme = () => {
        toggleTheme()
      }

      const onClickLogout = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <NavbarContainer bgColor={bgColor}>
          <Link to="/">
            <HeaderLogo
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
              }
              alt="website logo"
            />
          </Link>
          <ActionsControlContainer>
            <ThemButton
              data-testid="theme"
              type="button"
              onClick={onChangeTheme}
            >
              {isDarkTheme ? (
                <BsBrightnessHigh color="#ffffff" size={30} />
              ) : (
                <BsMoon size={30} />
              )}
            </ThemButton>
            <ProfileImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />
            <Popup
              modal
              trigger={
                <LogoutButton type="button" bg-color={bgColor} color={color}>
                  Logout
                </LogoutButton>
              }
            >
              {close => (
                <LogoutPopupContainer>
                  <ConfirmationTest>
                    Are you sure, you want to logout?
                  </ConfirmationTest>
                  <ButtonsContainer>
                    <CloseButton type="button" onClick={() => close()}>
                      Cancel
                    </CloseButton>
                    <ConfirmButton type="button" onClick={onClickLogout}>
                      Confirm
                    </ConfirmButton>
                  </ButtonsContainer>
                </LogoutPopupContainer>
              )}
            </Popup>
            <Popup
              modal
              trigger={
                <LogoutIconButton type="button">
                  <FiLogOut size={25} color={color} />
                </LogoutIconButton>
              }
              className="popup-content"
            >
              {close => (
                <LogoutPopupContainer>
                  <ConfirmationTest>
                    Are you sure, you want to logout?
                  </ConfirmationTest>
                  <ButtonsContainer>
                    <CloseButton
                      type="button"
                      data-testid="closeButton"
                      onClick={() => close()}
                    >
                      Cancel
                    </CloseButton>

                    <ConfirmButton type="button" onClick={onClickLogout}>
                      Confirm
                    </ConfirmButton>
                  </ButtonsContainer>
                </LogoutPopupContainer>
              )}
            </Popup>
          </ActionsControlContainer>
        </NavbarContainer>
      )
    }}
  </ThemesAndVideoContext.Consumer>
)

export default withRouter(Header)
