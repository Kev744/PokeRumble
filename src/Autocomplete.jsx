import React, { Component, Fragment } from "react";
import { getLocalizedString } from "./utils/TranslationData";

class Autocomplete extends Component {
    constructor(props) {
        super(props);
        this.input = React.createRef();
        this.state = {
            activeSuggestion: 0,
            filteredSuggestions: [],
            showSuggestions: false
        };
    }

    getSnapshotBeforeUpdate(prevProps) {
        return !prevProps.disableInput && this.props.disableInput && document.activeElement === this.input.current;
    }

    componentDidUpdate(prevProps, prevState, wasFocused) {
        if (wasFocused) this.restoreFocus = true;
        if (prevProps.disableInput && !this.props.disableInput) {
            if (this.restoreFocus && document.activeElement === document.body) {
                this.input.current.focus();
            }
            this.restoreFocus = false;
        }
    }

    onChange = e => {
        const {suggestions, showSuggestion} = this.props;
        const userInput = e.target.value;

        this.props.disableInput ? this.props.onNameChange("") : this.props.onNameChange(userInput)

        if (!showSuggestion) {
            return;
        }

        const filteredSuggestions = suggestions.filter(
            suggestion =>
                suggestion.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().startsWith(userInput.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase())
        ).slice(0,5);

        this.setState({
            activeSuggestion: 0,
            filteredSuggestions,
            showSuggestions: true,
        });
    };

    onClick = e => {
        this.setState({
            activeSuggestion: 0,
            filteredSuggestions: [],
            showSuggestions: false,
        });
        this.props.disableInput ? this.props.onNameChange("") : this.props.onNameChange(e.target.innerText)

    };

    onMouseOver = e => {
        const {filteredSuggestions} = this.state;
        this.setState({
            activeSuggestion: filteredSuggestions.indexOf(e.target.innerText),
        });
    }

    onMouseLeave = () => {
        this.setState({
            showSuggestions : false
        })
    }

    onKeyDown = e => {
        if (this.props.disableInput || e.nativeEvent.isComposing || e.keyCode === 229) return;
        const {activeSuggestion, filteredSuggestions, showSuggestions} = this.state;
        if (!this.props.showSuggestion || !showSuggestions) return;

        if (e.key === "Enter") {
            const suggestion = filteredSuggestions[activeSuggestion];
            const exact = filteredSuggestions.some(name => name.toLowerCase() === this.props.name.toLowerCase());
            if (suggestion && !exact) this.props.onNameChange(suggestion);
            this.setState({showSuggestions: false});
        } else if (e.key === "ArrowDown") {
            this.setState({activeSuggestion: activeSuggestion < filteredSuggestions.length - 1 ? activeSuggestion + 1 : 0});
        }

        else if (e.key === "ArrowUp") {
            this.setState({activeSuggestion: activeSuggestion > 0 ? activeSuggestion - 1 : filteredSuggestions.length - 1})
        }
    };

    render() {
        const {
            onChange,
            onClick,
            onKeyDown,
            onMouseOver,
            onMouseLeave,
            state: {
                activeSuggestion,
                filteredSuggestions,
                showSuggestions
            }
        } = this;

        let suggestionsListComponent;

        if (!this.props.disableInput && this.props.showSuggestion && showSuggestions && this.props.name) {
            if (filteredSuggestions.length) {
                suggestionsListComponent = (
                    <ul className="suggestions" onMouseOver={onMouseOver} onMouseLeave={onMouseLeave}>
                        {filteredSuggestions.map((suggestion, index) => (
                            <li
                                key={suggestion}
                                className={index === activeSuggestion ? "suggestion-active" : undefined}
                                onClick={onClick}
                            >
                                {suggestion}
                            </li>
                        ))}
                    </ul>
                );
            } else {
                suggestionsListComponent = (
                    <div className="no-suggestions">
                        <em>{getLocalizedString(this.props.lang, "noSuggestions")}</em>
                    </div>
                );
            }
        }

        return (
            <Fragment>
                <label>
                <input
                    ref={this.input}
                    type="text"
                    title={getLocalizedString(this.props.lang, "inputName")}
                    aria-label={getLocalizedString(this.props.lang, "inputName")}
                    name="inputPokemonName"
                    disabled={this.props.disableInput}
                    onChange={onChange}
                    onKeyDown={onKeyDown}
                    value={this.props.name}
                />
                </label>
                {suggestionsListComponent}
            </Fragment>
        );
    }
}

export default Autocomplete;
