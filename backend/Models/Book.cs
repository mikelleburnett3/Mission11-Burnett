using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Mission11Backend.Models;

[Table("Books")]
public class Book
{
    [Key]
    [Column("BookID")]
    public int BookID { get; set; }

    [Required]
    [Column("Title", TypeName = "TEXT")]
    public string Title { get; set; } = null!;

    [Required]
    [Column("Author", TypeName = "TEXT")]
    public string Author { get; set; } = null!;

    [Required]
    [Column("Publisher", TypeName = "TEXT")]
    public string Publisher { get; set; } = null!;

    [Required]
    [Column("ISBN", TypeName = "TEXT")]
    public string ISBN { get; set; } = null!;

    [Required]
    [Column("Classification", TypeName = "TEXT")]
    public string Classification { get; set; } = null!;

    [Required]
    [Column("Category", TypeName = "TEXT")]
    public string Category { get; set; } = null!;

    [Required]
    [Column("PageCount", TypeName = "INTEGER")]
    public int PageCount { get; set; }

    [Required]
    [Column("Price", TypeName = "REAL")]
    public decimal Price { get; set; }
}

