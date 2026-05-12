def factorial(m):
    if m==0:
        result=1
    else:
        result=m*factorial(m-1)                           #factorial method
    return result


print("factorial of 9 is",factorial(9))