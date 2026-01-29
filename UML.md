# UML Diagrams - Engineering GPA Suite

## 1. Class Diagram
This diagram represents the logical modular structure of the vanilla JavaScript application. Although not strictly object-oriented, the code is organized into distinct logical modules for handling specific features.

```mermaid
classDiagram
    class Application {
        +init()
        +setupTabs()
    }

    class SGPACalculator {
        +HTMLElement listContainer
        +Object gradeMap
        +addRow()
        +removeRow()
        +calculate()
        +renderResult()
    }

    class CGPACalculator {
        +HTMLElement listContainer
        +addRow()
        +removeRow()
        +calculate()
        +renderResult()
    }

    class GoalPredictor {
        +HTMLElement inputs
        +predict()
        +validate()
        +computeRequiredScore()
        +showFeedback()
    }

    class DataModels {
        <<interface>>
    }

    class Subject {
        +String name
        +Float credits
        +Enum grade
    }

    class Semester {
        +Float sgpa
        +Float totalCredits
    }

    Application --> SGPACalculator : initializes
    Application --> CGPACalculator : initializes
    Application --> GoalPredictor : initializes
    
    SGPACalculator ..> Subject : manages list of
    CGPACalculator ..> Semester : manages list of
```

## 2. Sequence Diagram (Goal Prediction Process)
This sequence diagram details the interaction flow when a student uses the **Goal Predictor** feature to determine their required performance for future semesters.

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant UI as User Interface
    participant Logic as Script.js (Goal Logic)

    Note over Student, UI: User Interactions
    Student->>UI: Enters Current CGPA (e.g. 7.5)
    Student->>UI: Enters Credits Completed (e.g. 80)
    Student->>UI: Enters Total Degree Credits (e.g. 160)
    Student->>UI: Enters Target CGPA (e.g. 9.0)
    Student->>UI: Clicks "PREDICT" Button

    Note over UI, Logic: System Processing
    UI->>Logic: Event Listener Triggered
    
    activate Logic
    Logic->>Logic: Retrieve & Parse Inputs
    
    rect rgb(30, 30, 30)
        Note right of Logic: Validation Phase
        alt Any Input is NaN / Empty
            Logic-->>UI: Display Error "Please fill in all fields"
        else Total Credits <= Completed Credits
            Logic-->>UI: Display Error "Total credits must be > completed"
        end
    end

    rect rgb(20, 20, 50)
        Note right of Logic: Calculation Phase
        Logic->>Logic: remaining = Total - Completed
        Logic->>Logic: required = ((Target * Total) - (Current * Completed)) / remaining
    end

    rect rgb(30, 30, 30)
        Note right of Logic: Result Determination
        alt Required > 10
            Logic-->>UI: Update Goal Result (Type: IMPOSSIBLE)
             UI-->>Student: Show Red Alert "Mathematically Impossible"
        else Required <= 0
            Logic-->>UI: Update Goal Result (Type: SUCCESS)
            UI-->>Student: Show Green Alert "Already Achieved!"
        else Valid Score (0 < x <= 10)
            Logic-->>UI: Update Goal Result (Type: NEUTRAL)
             UI-->>Student: Show Blue Result "You need X SGPA"
        end
    end
    deactivate Logic
```
