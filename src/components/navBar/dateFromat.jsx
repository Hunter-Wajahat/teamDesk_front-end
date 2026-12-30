import React from 'react'

const DateFormat = (props) => {
  const date = props?.date ? new Date(props.date) : null;
  const isValidDate = date && !Number.isNaN(date.getTime());

  return (
    <time dateTime={isValidDate ? date.toISOString().slice(0, 10) : undefined}>
        {isValidDate ? date.toLocaleDateString(undefined, {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }) : "Not provided"}
      </time>
  )
}

export default DateFormat
