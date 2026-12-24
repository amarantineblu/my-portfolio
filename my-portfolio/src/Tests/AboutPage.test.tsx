import {render, screen} from "@testing-library/react"
import "@testing-library/jest-dom"
import {test, expect} from "vitest";
import About from "../Pages/About"

describe('Life Cycle of About Page', () => {
  test('about me present in about page', async () => {
    //arrange
      render (<About/>);
    //act
    const textElement = await screen.findByText(/About Me/i);
    //assert
    expect(textElement).toBeInTheDocument();
  });

  test('AI certificate credential is present', async () => {
    render(<About />);

    const credential = await screen.findByText(/Introduction to AI and LLMs/i);
    const verificationLink = screen.getByRole("link", {name: /Verify credential/i});

    expect(credential).toBeInTheDocument();
    expect(verificationLink).toHaveAttribute(
      "href",
      "https://cyberiadlabs.com/certificates/CYB-QKF7AVYAT974"
    );
  });
})