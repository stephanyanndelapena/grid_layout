import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Container() {
  return (
    <div className="container">
      <Header />
      <Body />
      <Footer/>
    </div>
  )
}
function Header() {
  return (
    <div className="header">
      <Hbox1 />
      <Hbox2 />
      <Hbox3 />
    </div>
  )
}
function Hbox1() {
  return (<div className="hbox1">
  </div>
  )
}
function Hbox2() {
  return (
    <div className="hbox2">
      <Pbox1 name="Stephany" />
      <Pbox2 surname="Dela Pena" />
    </div>
  )
}
function Pbox1(props) {
  return (
    <div className="pbox1">{props.name}
    </div>
  )
}
function Pbox2(props) {
  return (
    <div className="pbox2">{props.surname}
    </div>
  )
}
function Hbox3() {
  return (
    <div className="hbox3">
    </div>
  )
}
function Body() {
  return (
    <div className="body">
      <Right />
      <Left />
    </div>
  )
}
function Right() {
  return (
    <div className="right">
    </div>
  )
}
function Left() {
  return (
    <div className="left">
      <Lbox1 />
      <Lbox2 />
    </div>
  )
}
function Lbox1() {
  return (
    <div className="lbox1">
    </div>
  )
}
function Lbox2() {
  return (
    <div className="lbox2">
    </div>
  )
}
function Footer() {
  return (
    <div className="footer">
      <Fbox1 />
      <Fbox2 subj_code="C-PEITEL3"/>
      <Fbox3 section="IT3A"/>
      <Fbox4 />
    </div>
  )
}
function Fbox1() {
  return (
    <div className="fbox1">
    </div>
  )
}
function Fbox2(props) {
  return (
    <div className="fbox2">{props.subj_code}
    </div>
  )
}
function Fbox3(props) {
  return (
    <div className="fbox3">{props.section}
    </div>
  )
}
function Fbox4() {
  return (
    <div className="fbox4">
    </div>
  )
}
function App() {
  return (
    <Container />
  );
}

export default App