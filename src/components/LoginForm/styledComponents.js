import styled from 'styled-components'

export const AppContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${props => (props.isDarkTheme ? '#313131' : '#d7dfe9')};
`
export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  padding: 32px;
  border-radius: 9px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
  width: 350px;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#ffffff')};
`
export const LoginLogo = styled.img`
  width: 180px;
  align-self: center;
  margin-bottom: 15px;
`
export const InputContainer = styled.div`
  width: 100%;
  margin-top: 15px;
`
export const InputLabel = styled.label`
  font-family: 'Roboto';
  font-size: 13px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#7e858e')};
  font-weight: 500;
`

export const UserInput = styled.input`
  font-family: 'Roboto';
  font-size: 16px;
  color: #475569;
  outline: none;
  padding: 9px;
  width: 100%;
  border: 1px solid #94a3b8;
  border-radius: 5px;
  margin-top: 5px;
`
export const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 12px;
`
export const Checkbox = styled.input`
  width: 15px;
  height: 15px;
  margin-right: 5px;
`
export const ShowPassword = styled.label`
  font-family: 'Roboto';
  font-size: 15px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`
export const LoginButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  margin-top: 20px;
  font-family: 'Roboto';
  border: none;
  border-radius: 5px;
  font-size: 15px;
  height: 30px;
  font-weight: 600;
`
export const SubmitError = styled.p`
  font-family: 'Roboto';
  font-size: 12px;
  color: #ff0b37;
`
