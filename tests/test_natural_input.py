"""Tests for writing expressions the way people write them, and for the hints."""
import unittest

from calculator import (
    Calculator,
    InvalidExpression,
    evaluate_expression,
    format_number,
    graph_points,
    main,
    simple_fraction,
)


class TestNaturalInput(unittest.TestCase):
    def check(self, cases):
        for expression, expected in cases.items():
            with self.subTest(expression=expression):
                self.assertEqual(format_number(evaluate_expression(expression)), expected)

    def test_multiplication_without_a_sign(self):
        self.check({
            "2(3 + 4)": "14", "2(3)(4)": "24", "(2)3": "6", "2pi": "6.2831853071796",
            "5sin(30)": "2.5", "2sin30cos60": "0.5", "6/2(1+2)": "9",
        })
        self.assertEqual(graph_points("2x", 1, 3, count=2), [(1, 2), (3, 6)])

    def test_function_without_brackets(self):
        self.check({"sin30": "0.5", "sqrt9": "3", "sin 30 + 1": "1.5"})
        radians = Calculator("rad")
        self.assertEqual(evaluate_expression("sin 2pi", radians), 0)

    def test_last_bracket_can_be_left_out(self):
        self.check({"sin(30": "0.5", "2 * (3 + 4": "14", "sqrt(9 + (4 * 4": "5"})

    def test_symbols(self):
        self.check({"3×4": "12", "10÷2": "5", "5−2": "3", "√9": "3"})
        self.check({"∛27": "3", "5²": "25", "2³": "8"})
        self.assertEqual(evaluate_expression("π"), evaluate_expression("pi"))

    def test_last_answer(self):
        calc = Calculator()
        evaluate_expression("1 / 3", calc)
        self.assertEqual(evaluate_expression("Ans * 3", calc), 1)
        with self.assertRaises(ValueError):
            evaluate_expression("5 / 0", calc)
        self.assertEqual(evaluate_expression("ans + 1", calc), 2)


class TestHints(unittest.TestCase):
    def test_hints(self):
        cases = {
            "": "Write an expression first.",
            "2 +": "Something is missing after +.",
            "* 3": "Something is missing before *.",
            "2 + * 3": "Something is missing between + and *.",
            "2 3": "Write an operation between 2 and 3.",
            "(2 3)": "Write an operation between 2 and 3.",
            "()": "The brackets are empty.",
            "2)": "There is a ) without a ( before it.",
            "sin": "Something is missing after sin.",
            "5%": "Write a number after %. It finds the remainder: 10 % 3 is 1.",
            "log2(8)": "Put everything after log in brackets, such as log(2 * 3).",
            "2---3": "There are too many signs before 3.",
            "3 x 4": "x is only for graphs and tables. To multiply, use *.",
            "1,000": "Write numbers without a comma: 1000, or 1.5 for a decimal.",
            "hello + 1": 'The calculator does not know "hello".',
            "2 $ 3": 'The calculator does not know "$".',
        }
        for expression, hint in cases.items():
            with self.subTest(expression=expression):
                with self.assertRaises(InvalidExpression) as caught:
                    evaluate_expression(expression)
                self.assertEqual(caught.exception.hint, hint)

    def test_command_line_shows_the_hint(self):
        answers = iter(["2 +", "q"])
        printed = []
        main(input_func=lambda prompt: next(answers), output=printed.append)
        self.assertIn("Error: Invalid expression. Example: 2 + 3", printed)
        self.assertIn("Something is missing after +.", printed)


class TestResults(unittest.TestCase):
    def test_simple_fractions(self):
        cases = {1 / 3: "1/3", -2.5: "-5/2", 0.1 + 0.2: "3/10", 4.0: None, 2 ** 0.5: None, 1e-7: None, 12345678.5: None}
        for number, fraction in cases.items():
            with self.subTest(number=number):
                self.assertEqual(simple_fraction(number), fraction)

    def test_very_small_and_very_large_numbers(self):
        cases = {
            0.000001: "1 * 10 ^ -6", -1.5e-10: "-1.5 * 10 ^ -10", 1e30: "1 * 10 ^ 30",
            0.001: "0.001", 1e20: "1" + "0" * 20,
        }
        for number, text in cases.items():
            with self.subTest(number=number):
                self.assertEqual(format_number(number), text)
                self.assertAlmostEqual(evaluate_expression(text) / number, 1)


if __name__ == "__main__":
    unittest.main()
