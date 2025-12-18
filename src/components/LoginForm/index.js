import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import ThemesAndVideoContext from '../../context/ThemesAndVideoContext'

import {
  AppContainer,
  FormContainer,
  LoginLogo,
  InputContainer,
  InputLabel,
  UserInput,
  CheckboxContainer,
  Checkbox,
  ShowPassword,
  LoginButton,
  SubmitError,
} from './styledComponents'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeEventHandler = event => {
    this.setState({[event.target.name]: event.target.value})
  }

  OnShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderUsernameField = isDarkTheme => {
    const {username} = this.state
    return (
      <>
        <InputLabel isDarkTheme={isDarkTheme} htmlFor="username">
          USERNAME
        </InputLabel>
        <UserInput
          type="text"
          id="username"
          value={username}
          name="username"
          placeholder="Username"
          onChange={this.onChangeEventHandler}
        />
      </>
    )
  }

  renderPasswordField = isDarkTheme => {
    const {password, showPassword} = this.state
    return (
      <>
        <InputLabel isDarkTheme={isDarkTheme} htmlFor="password">
          PASSWORD
        </InputLabel>
        <UserInput
          type={showPassword ? 'text' : 'password'}
          id="password"
          value={password}
          name="password"
          placeholder="Password"
          onChange={this.onChangeEventHandler}
        />
        <CheckboxContainer>
          <Checkbox
            type="checkbox"
            id="checkbox"
            onChange={this.OnShowPassword}
          />
          <ShowPassword isDarkTheme={isDarkTheme} htmlFor="checkbox">
            Show Password
          </ShowPassword>
        </CheckboxContainer>
      </>
    )
  }

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <ThemesAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <AppContainer isDarkTheme={isDarkTheme}>
              <FormContainer
                isDarkTheme={isDarkTheme}
                onSubmit={this.onSubmitForm}
              >
                <LoginLogo
                  src={
                    isDarkTheme
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
                <InputContainer>
                  {this.renderUsernameField(isDarkTheme)}
                </InputContainer>
                <InputContainer>
                  {this.renderPasswordField(isDarkTheme)}
                </InputContainer>
                <LoginButton>Login</LoginButton>
                {showSubmitError && <SubmitError>*{errorMsg}</SubmitError>}
              </FormContainer>
            </AppContainer>
          )
        }}
      </ThemesAndVideoContext.Consumer>
    )
  }
}

export default LoginForm
