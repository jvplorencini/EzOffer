type Props = {
  tipo: string;
};

export default function IconUser({ tipo }: Props) {
  const divStyle: React.CSSProperties = {
    padding: "30px",
    width: "150px",
    height: "150px",
    backgroundColor: "var(--verde)",
    borderRadius: "100px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "var(--branco)",
  };

  const iconStyle: React.CSSProperties = {
    fontSize: "70px",
  };

  return (
    <div style={divStyle}>
      <i className={"fa-solid " + `${tipo === "comprador" ? "fa-user" : "fa-motorcycle rotate-icon"}`} style={iconStyle}></i>
    </div>
  );
}
