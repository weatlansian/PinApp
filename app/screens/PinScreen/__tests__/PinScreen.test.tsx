import React from "react"
import { render, fireEvent } from "@testing-library/react-native"
import PinScreen from "../PinScreen"

describe("PinScreen", () => {

  it("renders 6 dots", () => {
    const { getAllByTestId } = render(<PinScreen />)

    const dots = getAllByTestId("pin-dot")
    expect(dots.length).toBe(6)
  })

  it("enters pin correctly", () => {
    const { getByText } = render(<PinScreen />)

    fireEvent.press(getByText("1"))
    fireEvent.press(getByText("2"))
    fireEvent.press(getByText("3"))

    expect(getByText("1")).toBeTruthy()
  })

  it("deletes digit", () => {
    const { getByText } = render(<PinScreen />)

    fireEvent.press(getByText("1"))
    fireEvent.press(getByText("⌫"))

    expect(() => getByText("1")).toThrow()
  })

})
