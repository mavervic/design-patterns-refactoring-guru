# Abstract Factory

## Intent

**Abstract Factory** is a creational design pattern that lets you produce families of related objects without specifying their concrete classes.

![Abstract Factory pattern](https://refactoring.guru/images/patterns/content/abstract-factory/abstract-factory-en.png?id=d0210ee255712a245fead94a3fafabe0)

## Problem

Imagine that you’re creating a furniture shop simulator. Your code consists of classes that represent:

1. A family of related products, say: `Chair` + `Sofa` + `CoffeeTable`.
2. Several variants of this family. For example, products `Chair` + `Sofa` + `CoffeeTable` are available in these variants: `Modern`, `Victorian`, `ArtDeco`.

![Product families and their variants.](https://refactoring.guru/images/patterns/diagrams/abstract-factory/problem-en.png?id=e38c307511e684828be898de02d6c268)

You need a way to create individual furniture objects so that they match other objects of the same family. Customers get quite mad when they receive non-matching furniture.

![](https://refactoring.guru/images/patterns/content/abstract-factory/abstract-factory-comic-1-en.png?id=f4012920c5034122eedbb0c9fec0cdb3)

Also, you don’t want to change existing code when adding new products or families of products to the program. Furniture vendors update their catalogs very often, and you wouldn’t want to change the core code each time it happens.

## Solution

The first thing the Abstract Factory pattern suggests is to explicitly declare interfaces for each distinct product of the product family (e.g., chair, sofa or coffee table). Then you can make all variants of products follow those interfaces. For example, all chair variants can implement the `Chair` interface; all coffee table variants can implement the `CoffeeTable` interface, and so on.

![The Chairs class hierarchy](https://refactoring.guru/images/patterns/diagrams/abstract-factory/solution1.png?id=71f2018d8bb443b9cce90d57110675e3)

The next move is to declare the _Abstract Factory_—an interface with a list of creation methods for all products that are part of the product family (for example, `createChair`, `createSofa` and `createCoffeeTable`). These methods must return **abstract** product types represented by the interfaces we extracted previously: `Chair`, `Sofa`, `CoffeeTable` and so on.

![The _Factories_ class hierarchy](https://refactoring.guru/images/patterns/diagrams/abstract-factory/solution2.png?id=53975d6e4714c6f942633a879f7ac571)

Now, how about the product variants? For each variant of a product family, we create a separate factory class based on the `AbstractFactory` interface. A factory is a class that returns products of a particular kind. For example, the `ModernFurnitureFactory` can only create `ModernChair`, `ModernSofa` and `ModernCoffeeTable` objects.

The client code has to work with both factories and products via their respective abstract interfaces. This lets you change the type of a factory that you pass to the client code, as well as the product variant that the client code receives, without breaking the actual client code.

![](https://refactoring.guru/images/patterns/content/abstract-factory/abstract-factory-comic-2-en.png?id=fbce1a263acfefc76074fd20fae7b8c3)

Say the client wants a factory to produce a chair. The client doesn’t have to be aware of the factory’s class, nor does it matter what kind of chair it gets. Whether it’s a Modern model or a Victorian-style chair, the client must treat all chairs in the same manner, using the abstract `Chair` interface. With this approach, the only thing that the client knows about the chair is that it implements the `sitOn` method in some way. Also, whichever variant of the chair is returned, it’ll always match the type of sofa or coffee table produced by the same factory object.

There’s one more thing left to clarify: if the client is only exposed to the abstract interfaces, what creates the actual factory objects? Usually, the application creates a concrete factory object at the initialization stage. Just before that, the app must select the factory type depending on the configuration or the environment settings.

## Structure

![Abstract Factory design pattern](https://refactoring.guru/images/patterns/diagrams/abstract-factory/structure.png?id=a3112cdd98765406af94595a3c5e7762)![Abstract Factory design pattern](https://refactoring.guru/images/patterns/diagrams/abstract-factory/structure-indexed.png?id=6ae1c99cbd90cf58753c633624fb1a04)

1. **Abstract Products** declare interfaces for a set of distinct but related products which make up a product family.
2. **Concrete Products** are various implementations of abstract products, grouped by variants. Each abstract product (chair/sofa) must be implemented in all given variants (Victorian/Modern).
3. The **Abstract Factory** interface declares a set of methods for creating each of the abstract products.
4. **Concrete Factories** implement creation methods of the abstract factory. Each concrete factory corresponds to a specific variant of products and creates only those product variants.
5. Although concrete factories instantiate concrete products, signatures of their creation methods must return corresponding _abstract_ products. This way the client code that uses a factory doesn’t get coupled to the specific variant of the product it gets from a factory. The **Client** can work with any concrete factory/product variant, as long as it communicates with their objects via abstract interfaces.

## Pseudocode

This example illustrates how the **Abstract Factory** pattern can be used for creating cross-platform UI elements without coupling the client code to concrete UI classes, while keeping all created elements consistent with a selected operating system.

![The class diagram for the Abstract Factory pattern example](https://refactoring.guru/images/patterns/diagrams/abstract-factory/example.png?id=5928a61d18bf00b047463471c599100a)

The cross-platform UI classes example.

The same UI elements in a cross-platform application are expected to behave similarly, but look a little bit different under different operating systems. Moreover, it’s your job to make sure that the UI elements match the style of the current operating system. You wouldn’t want your program to render macOS controls when it’s executed in Windows.

The Abstract Factory interface declares a set of creation methods that the client code can use to produce different types of UI elements. Concrete factories correspond to specific operating systems and create the UI elements that match that particular OS.

It works like this: when an application launches, it checks the type of the current operating system. The app uses this information to create a factory object from a class that matches the operating system. The rest of the code uses this factory to create UI elements. This prevents the wrong elements from being created.

With this approach, the client code doesn’t depend on concrete classes of factories and UI elements as long as it works with these objects via their abstract interfaces. This also lets the client code support other factories or UI elements that you might add in the future.

As a result, you don’t need to modify the client code each time you add a new variation of UI elements to your app. You just have to create a new factory class that produces these elements and slightly modify the app’s initialization code so it selects that class when appropriate.

```
// The abstract factory interface declares a set of methods that
// return different abstract products. These products are called
// a family and are related by a high-level theme or concept.
// Products of one family are usually able to collaborate among
// themselves. A family of products may have several variants,
// but the products of one variant are incompatible with the
// products of another variant.
interface GUIFactory is
    method createButton():Button
    method createCheckbox():Checkbox

// Concrete factories produce a family of products that belong
// to a single variant. The factory guarantees that the
// resulting products are compatible. Signatures of the concrete
// factory's methods return an abstract product, while inside
// the method a concrete product is instantiated.
class WinFactory implements GUIFactory is
    method createButton():Button is
        return new WinButton()
    method createCheckbox():Checkbox is
        return new WinCheckbox()

// Each concrete factory has a corresponding product variant.
class MacFactory implements GUIFactory is
    method createButton():Button is
        return new MacButton()
    method createCheckbox():Checkbox is
        return new MacCheckbox()

// Each distinct product of a product family should have a base
// interface. All variants of the product must implement this
// interface.
interface Button is
    method paint()

// Concrete products are created by corresponding concrete
// factories.
class WinButton implements Button is
    method paint() is
        // Render a button in Windows style.

class MacButton implements Button is
    method paint() is
        // Render a button in macOS style.

// Here's the base interface of another product. All products
// can interact with each other, but proper interaction is
// possible only between products of the same concrete variant.
interface Checkbox is
    method paint()

class WinCheckbox implements Checkbox is
    method paint() is
        // Render a checkbox in Windows style.

class MacCheckbox implements Checkbox is
    method paint() is
        // Render a checkbox in macOS style.

// The client code works with factories and products only
// through abstract types: GUIFactory, Button and Checkbox. This
// lets you pass any factory or product subclass to the client
// code without breaking it.
class Application is
    private field factory: GUIFactory
    private field button: Button
    constructor Application(factory: GUIFactory) is
        this.factory = factory
    method createUI() is
        this.button = factory.createButton()
    method paint() is
        button.paint()

// The application picks the factory type depending on the
// current configuration or environment settings and creates it
// at runtime (usually at the initialization stage).
class ApplicationConfigurator is
    method main() is
        config = readApplicationConfigFile()

        if (config.OS == "Windows") then
            factory = new WinFactory()
        else if (config.OS == "Mac") then
            factory = new MacFactory()
        else
            throw new Exception("Error! Unknown operating system.")

        Application app = new Application(factory)
```

## Applicability

Use the Abstract Factory when your code needs to work with various families of related products, but you don’t want it to depend on the concrete classes of those products—they might be unknown beforehand or you simply want to allow for future extensibility.

The Abstract Factory provides you with an interface for creating objects from each class of the product family. As long as your code creates objects via this interface, you don’t have to worry about creating the wrong variant of a product which doesn’t match the products already created by your app.

Consider implementing the Abstract Factory when you have a class with a set of [Factory Methods](/design-patterns/factory-method) that blur its primary responsibility.

In a well-designed program _each class is responsible only for one thing_. When a class deals with multiple product types, it may be worth extracting its factory methods into a stand-alone factory class or a full-blown Abstract Factory implementation.

## How to Implement

1. Map out a matrix of distinct product types versus variants of these products.
2. Declare abstract product interfaces for all product types. Then make all concrete product classes implement these interfaces.
3. Declare the abstract factory interface with a set of creation methods for all abstract products.
4. Implement a set of concrete factory classes, one for each product variant.
5. Create factory initialization code somewhere in the app. It should instantiate one of the concrete factory classes, depending on the application configuration or the current environment. Pass this factory object to all classes that construct products.
6. Scan through the code and find all direct calls to product constructors. Replace them with calls to the appropriate creation method on the factory object.

## Pros and Cons

- You can be sure that the products you’re getting from a factory are compatible with each other.
- You avoid tight coupling between concrete products and client code.
- _Single Responsibility Principle_. You can extract the product creation code into one place, making the code easier to support.
- _Open/Closed Principle_. You can introduce new variants of products without breaking existing client code.

- The code may become more complicated than it should be, since a lot of new interfaces and classes are introduced along with the pattern.

## Relations with Other Patterns

- Many designs start by using [Factory Method](/design-patterns/factory-method) (less complicated and more customizable via subclasses) and evolve toward [Abstract Factory](/design-patterns/abstract-factory), [Prototype](/design-patterns/prototype), or [Builder](/design-patterns/builder) (more flexible, but more complicated).
- [Builder](/design-patterns/builder) focuses on constructing complex objects step by step. [Abstract Factory](/design-patterns/abstract-factory) specializes in creating families of related objects. _Abstract Factory_ returns the product immediately, whereas _Builder_ lets you run some additional construction steps before fetching the product.
- [Abstract Factory](/design-patterns/abstract-factory) classes are often based on a set of [Factory Methods](/design-patterns/factory-method), but you can also use [Prototype](/design-patterns/prototype) to compose the methods on these classes.
- [Abstract Factory](/design-patterns/abstract-factory) can serve as an alternative to [Facade](/design-patterns/facade) when you only want to hide the way the subsystem objects are created from the client code.
- You can use [Abstract Factory](/design-patterns/abstract-factory) along with [Bridge](/design-patterns/bridge). This pairing is useful when some abstractions defined by _Bridge_ can only work with specific implementations. In this case, _Abstract Factory_ can encapsulate these relations and hide the complexity from the client code.
- [Abstract Factories](/design-patterns/abstract-factory), [Builders](/design-patterns/builder) and [Prototypes](/design-patterns/prototype) can all be implemented as [Singletons](/design-patterns/singleton).

## Extra Content

- Read our [Factory Comparison](/design-patterns/factory-comparison) to learn more about the differences between various factory patterns and concepts.

[![](https://refactoring.guru/images/patterns/banners/patterns-book-banner-3.png?id=7d445df13c80287beaab234b4f3b698c)](/design-patterns/book)

### Support our free website and own the eBook!

- 22 design patterns and 8 principles explained in depth.
- 409 well-structured, easy to read, jargon-free pages.
- 225 clear and helpful illustrations and diagrams.
- An archive with code examples in 11 languages.
- All devices supported: PDF/EPUB/MOBI/KFX formats.

[Learn more…](/design-patterns/book)

#### Read next

[Factory Comparison](/design-patterns/factory-comparison)

#### Return

[Factory Method](/design-patterns/factory-method)

[![](https://refactoring.guru/images/patterns/book/web-cover-en.png?id=328861769fd11617674e3b8a7e2dd9e7)](/design-patterns/book)

This article is a part of our eBook
**Dive Into Design Patterns**.

[Learn more…](/design-patterns/book)

[![Refactoring.Guru](/images/content-public/logos/logo-new.png?id=97d554614702483f31e38b32e82d8e34)](/)

- [Premium Content](/store)
  - [Design Patterns eBook](/design-patterns/book)
  - [Refactoring Course](/refactoring/course)
- [Refactoring](/refactoring)
  - [What is Refactoring](/refactoring/what-is-refactoring)
    - [Clean code](/refactoring/what-is-refactoring)
    - [Technical debt](/refactoring/technical-debt)
    - [When to refactor](/refactoring/when)
    - [How to refactor](/refactoring/how-to)
  - [Catalog](/refactoring/catalog)
  - [Code Smells](/refactoring/smells)
    - [Bloaters](/refactoring/smells/bloaters)
      - [Long Method](/smells/long-method)
      - [Large Class](/smells/large-class)
      - [Primitive Obsession](/smells/primitive-obsession)
      - [Long Parameter List](/smells/long-parameter-list)
      - [Data Clumps](/smells/data-clumps)
    - [Object-Orientation Abusers](/refactoring/smells/oo-abusers)
      - [Switch Statements](/smells/switch-statements)
      - [Temporary Field](/smells/temporary-field)
      - [Refused Bequest](/smells/refused-bequest)
      - [Alternative Classes with Different Interfaces](/smells/alternative-classes-with-different-interfaces)
    - [Change Preventers](/refactoring/smells/change-preventers)
      - [Divergent Change](/smells/divergent-change)
      - [Shotgun Surgery](/smells/shotgun-surgery)
      - [Parallel Inheritance Hierarchies](/smells/parallel-inheritance-hierarchies)
    - [Dispensables](/refactoring/smells/dispensables)
      - [Comments](/smells/comments)
      - [Duplicate Code](/smells/duplicate-code)
      - [Lazy Class](/smells/lazy-class)
      - [Data Class](/smells/data-class)
      - [Dead Code](/smells/dead-code)
      - [Speculative Generality](/smells/speculative-generality)
    - [Couplers](/refactoring/smells/couplers)
      - [Feature Envy](/smells/feature-envy)
      - [Inappropriate Intimacy](/smells/inappropriate-intimacy)
      - [Message Chains](/smells/message-chains)
      - [Middle Man](/smells/middle-man)
    - [Other Smells](/refactoring/smells/other)
      - [Incomplete Library Class](/smells/incomplete-library-class)
  - [Refactorings](/refactoring/techniques)
    - [Composing Methods](/refactoring/techniques/composing-methods)
      - [Extract Method](/extract-method)
      - [Inline Method](/inline-method)
      - [Extract Variable](/extract-variable)
      - [Inline Temp](/inline-temp)
      - [Replace Temp with Query](/replace-temp-with-query)
      - [Split Temporary Variable](/split-temporary-variable)
      - [Remove Assignments to Parameters](/remove-assignments-to-parameters)
      - [Replace Method with Method Object](/replace-method-with-method-object)
      - [Substitute Algorithm](/substitute-algorithm)
    - [Moving Features between Objects](/refactoring/techniques/moving-features-between-objects)
      - [Move Method](/move-method)
      - [Move Field](/move-field)
      - [Extract Class](/extract-class)
      - [Inline Class](/inline-class)
      - [Hide Delegate](/hide-delegate)
      - [Remove Middle Man](/remove-middle-man)
      - [Introduce Foreign Method](/introduce-foreign-method)
      - [Introduce Local Extension](/introduce-local-extension)
    - [Organizing Data](/refactoring/techniques/organizing-data)
      - [Self Encapsulate Field](/self-encapsulate-field)
      - [Replace Data Value with Object](/replace-data-value-with-object)
      - [Change Value to Reference](/change-value-to-reference)
      - [Change Reference to Value](/change-reference-to-value)
      - [Replace Array with Object](/replace-array-with-object)
      - [Duplicate Observed Data](/duplicate-observed-data)
      - [Change Unidirectional Association to Bidirectional](/change-unidirectional-association-to-bidirectional)
      - [Change Bidirectional Association to Unidirectional](/change-bidirectional-association-to-unidirectional)
      - [Replace Magic Number with Symbolic Constant](/replace-magic-number-with-symbolic-constant)
      - [Encapsulate Field](/encapsulate-field)
      - [Encapsulate Collection](/encapsulate-collection)
      - [Replace Type Code with Class](/replace-type-code-with-class)
      - [Replace Type Code with Subclasses](/replace-type-code-with-subclasses)
      - [Replace Type Code with State/Strategy](/replace-type-code-with-state-strategy)
      - [Replace Subclass with Fields](/replace-subclass-with-fields)
    - [Simplifying Conditional Expressions](/refactoring/techniques/simplifying-conditional-expressions)
      - [Decompose Conditional](/decompose-conditional)
      - [Consolidate Conditional Expression](/consolidate-conditional-expression)
      - [Consolidate Duplicate Conditional Fragments](/consolidate-duplicate-conditional-fragments)
      - [Remove Control Flag](/remove-control-flag)
      - [Replace Nested Conditional with Guard Clauses](/replace-nested-conditional-with-guard-clauses)
      - [Replace Conditional with Polymorphism](/replace-conditional-with-polymorphism)
      - [Introduce Null Object](/introduce-null-object)
      - [Introduce Assertion](/introduce-assertion)
    - [Simplifying Method Calls](/refactoring/techniques/simplifying-method-calls)
      - [Rename Method](/rename-method)
      - [Add Parameter](/add-parameter)
      - [Remove Parameter](/remove-parameter)
      - [Separate Query from Modifier](/separate-query-from-modifier)
      - [Parameterize Method](/parameterize-method)
      - [Replace Parameter with Explicit Methods](/replace-parameter-with-explicit-methods)
      - [Preserve Whole Object](/preserve-whole-object)
      - [Replace Parameter with Method Call](/replace-parameter-with-method-call)
      - [Introduce Parameter Object](/introduce-parameter-object)
      - [Remove Setting Method](/remove-setting-method)
      - [Hide Method](/hide-method)
      - [Replace Constructor with Factory Method](/replace-constructor-with-factory-method)
      - [Replace Error Code with Exception](/replace-error-code-with-exception)
      - [Replace Exception with Test](/replace-exception-with-test)
    - [Dealing with Generalization](/refactoring/techniques/dealing-with-generalization)
      - [Pull Up Field](/pull-up-field)
      - [Pull Up Method](/pull-up-method)
      - [Pull Up Constructor Body](/pull-up-constructor-body)
      - [Push Down Method](/push-down-method)
      - [Push Down Field](/push-down-field)
      - [Extract Subclass](/extract-subclass)
      - [Extract Superclass](/extract-superclass)
      - [Extract Interface](/extract-interface)
      - [Collapse Hierarchy](/collapse-hierarchy)
      - [Form Template Method](/form-template-method)
      - [Replace Inheritance with Delegation](/replace-inheritance-with-delegation)
      - [Replace Delegation with Inheritance](/replace-delegation-with-inheritance)
- [Design Patterns](/design-patterns)
  - [What is a Pattern](/design-patterns/what-is-pattern)
    - [What's a design pattern?](/design-patterns/what-is-pattern)
    - [History of patterns](/design-patterns/history)
    - [Why should I learn patterns?](/design-patterns/why-learn-patterns)
    - [Criticism of patterns](/design-patterns/criticism)
    - [Classification of patterns](/design-patterns/classification)
  - [Catalog](/design-patterns/catalog)
  - [Creational Patterns](/design-patterns/creational-patterns)
    - [Factory Method](/design-patterns/factory-method)
    - [Abstract Factory](/design-patterns/abstract-factory)
    - [Builder](/design-patterns/builder)
    - [Prototype](/design-patterns/prototype)
    - [Singleton](/design-patterns/singleton)
  - [Structural Patterns](/design-patterns/structural-patterns)
    - [Adapter](/design-patterns/adapter)
    - [Bridge](/design-patterns/bridge)
    - [Composite](/design-patterns/composite)
    - [Decorator](/design-patterns/decorator)
    - [Facade](/design-patterns/facade)
    - [Flyweight](/design-patterns/flyweight)
    - [Proxy](/design-patterns/proxy)
  - [Behavioral Patterns](/design-patterns/behavioral-patterns)
    - [Chain of Responsibility](/design-patterns/chain-of-responsibility)
    - [Command](/design-patterns/command)
    - [Iterator](/design-patterns/iterator)
    - [Mediator](/design-patterns/mediator)
    - [Memento](/design-patterns/memento)
    - [Observer](/design-patterns/observer)
    - [State](/design-patterns/state)
    - [Strategy](/design-patterns/strategy)
    - [Template Method](/design-patterns/template-method)
    - [Visitor](/design-patterns/visitor)
  - [Code Examples](/design-patterns/examples)
    - [C#](/design-patterns/csharp)
    - [C++](/design-patterns/cpp)
    - [Go](/design-patterns/go)
    - [Java](/design-patterns/java)
    - [PHP](/design-patterns/php)
    - [Python](/design-patterns/python)
    - [Ruby](/design-patterns/ruby)
    - [Rust](/design-patterns/rust)
    - [Swift](/design-patterns/swift)
    - [TypeScript](/design-patterns/typescript)

[Sign in](https://refactoring.guru/login "Sign in")
[Contact us](https://feedback.refactoring.guru/ "Contact us")

[![Refactoring.Guru](/images/content-public/logos/logo-new-mobile.png?id=ea18aa9b032eaa92835ed6d472b03b4a)](/)

[Shop Now!](/store)

- English

  [English](https://refactoring.guru/design-patterns/abstract-factory "English")
  [Español](https://refactoring.guru/es/design-patterns/abstract-factory "Español")
  [Français](https://refactoring.guru/fr/design-patterns/abstract-factory "Français")
  [日本語](https://refactoring.guru/ja/design-patterns/abstract-factory "日本語")
  [한국어](https://refactoring.guru/ko/design-patterns/abstract-factory "한국어")
  [Polski](https://refactoring.guru/pl/design-patterns/abstract-factory "Polski")
  [Português Brasileiro](https://refactoring.guru/pt-br/design-patterns/abstract-factory "Português Brasileiro")
  [Русский](https://refactoring.guru/ru/design-patterns/abstract-factory "Русский")
  [Українська](https://refactoring.guru/uk/design-patterns/abstract-factory "Українська")
  [中文](https://refactoringguru.cn/design-patterns/abstract-factory "中文")

- [Contact us](https://feedback.refactoring.guru/?show_feedback_form_private=true "Contact us")
- [Sign in](https://refactoring.guru/login "Sign in")

- [Home](/)
- [Refactoring](/refactoring)
- [Design Patterns](/design-patterns)
- [Premium Content](/store)
- [Git Course](https://gitbybit.com/)
- [Forum](https://refactoring.userecho.com/)
- [Contact us](https://refactoring.userecho.com/)

2014-2026 [Refactoring.Guru](/). All rights reserved.
Illustrations by [Dmitry Zhart](http://zhart.us/)

- [Terms & Conditions](/terms)
- [Privacy Policy](/privacy-policy)
- [Content Usage Policy](/content-usage-policy)
- [About us](/site-about)

**Ukrainian office:**

![Organization address](/images/content-public/icons/fa-building.svg?id=07fc08377514bd473225f627b40a1608) FOP Olga Skobeleva
Abolmasova 7
Kyiv, Ukraine, 02002
Email: support@refactoring.guru

**Spanish office:**

![Organization address](/images/content-public/icons/fa-building.svg?id=07fc08377514bd473225f627b40a1608) Oleksandr Shvets
Avda Pamplona 64
Pamplona, Spain, 31009
Email: support@refactoring.guru
