import React from "react";
import { Button, InputGroup, FormControl, Dropdown } from "react-bootstrap";

const ScreenerHeader = ({ setSearchTerm, setSortBy }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      {/* Search */}
      <InputGroup style={{ maxWidth: "300px" }}>
        <FormControl
          placeholder="Search stocks..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </InputGroup>

      <div className="d-flex gap-2">
        <Button variant="outline-secondary">Reset Filters</Button>
        <Button variant="outline-primary">
          <i className="bi bi-download"></i>
        </Button>
        <Button variant="outline-secondary">
          <i className="bi bi-grid"></i>
        </Button>

        <Dropdown onSelect={(val) => setSortBy(val)}>
          <Dropdown.Toggle variant="outline-secondary">
            Sort by
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item eventKey="Market Cap">Market Cap</Dropdown.Item>
            <Dropdown.Item eventKey="Price">Price</Dropdown.Item>
            <Dropdown.Item eventKey="% Change">% Change</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </div>
  );
};

export default ScreenerHeader;
